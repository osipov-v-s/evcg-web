import React, { useState, useEffect } from 'react';
import api from '../../../services/api/api';
import toast, { Toaster } from 'react-hot-toast';
import { useAuth } from '../../../contexts/AuthContext';
import { Button } from '../../ui/reusable/button';
import { Trash } from 'lucide-react';
import { FieldInput } from '../../ui/reusable/fieldInput';
import "./css/style.css"

interface ApiTemplateProps<T> {
    postApiUrl?: string;
    getApiUrl: string;
    deleteApiUrl?: string;
    patchApiUrl?: string;
    apiParams: Array<keyof T>; // Array of field names for the form
    paramsAddons?: Record<string, any>; // functions dict for each param (additional logic if required)
    name: string;
    idField?: keyof T; // Customizable ID field, defaults to 'id'
}

export const ApiTemplate = <T extends Record<string, unknown>>({
    postApiUrl, 
    getApiUrl, 
    deleteApiUrl, 
    patchApiUrl,
    apiParams, 
    paramsAddons,
    name,
    idField = 'id' as keyof T,
}: ApiTemplateProps<T>) => {
    
    const [data, setData] = useState<T[]>([]);
    const [newValue, setNewValue] = useState<Partial<T>>({}); // call for adding new item (via button)
    const [changedId, setChangedId] = useState<Partial<number>>(0) // call for update an item
    const [loading, setLoading] = useState(false);
    const { getToken } = useAuth(); // Make sure this hook is defined

    // Fetch data on component mount
    useEffect(() => {
        if (!getApiUrl) return;
        
        const fetchData = async () => {
            try {
                setLoading(true);
                const token = getToken();
                const response = await api.get<T[]>(getApiUrl, {
                    headers: { Authorization: token }
                });
                setData(response.data);
            } catch(err) {
                console.error('Error fetching data:', err);
                toast.error('Не удалось загрузить справочник');
            } finally {
                setLoading(false);
            }
        };
        
        fetchData();
    }, [getApiUrl]); // Re-fetch if URL changes

    // Handle form input changes
    const updateNewValue = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNewValue(prev => ({ ...prev, [name]: value }));
    };
    const updateDataValue = (e: React.ChangeEvent<HTMLInputElement>, itemId: any) => {
        if (!itemId) {
            toast.error("Id элемента не найдено!")
            return
        }
        const {name, value} = e.target
        console.log(value)
        setData(prevData => prevData.map(dataItem => dataItem.id === itemId ? {...dataItem, [name]: value} : dataItem))
        setChangedId(itemId)
    }

    // Add new data
    const addData = async (e: React.FormEvent) => {
        e.preventDefault();
        
        if (!postApiUrl) return;
        
        try {
            setLoading(true);
            const token = getToken();
            await api.post(postApiUrl, newValue, {
                headers: { Authorization: token }
            });
            
            // Refresh data after adding
            const response = await api.get<T[]>(getApiUrl, {
                headers: { Authorization: token }
            });
            setData(response.data);
            
            // Reset form
            setNewValue({});
        } catch(err) {
            console.error('Error adding data:', err);
            toast.error('Не удалось добавить запись');
        } finally {
            setLoading(false);
        }
    };

    // Delete data
    const deleteData = async (item: T) => {
        const itemId = item[idField];
        
        if (!itemId) {
            console.error("Error: No ID field found in data");
            return;
        }
        
        try {
            setLoading(true);
            const token = getToken();
            await api.delete(`${deleteApiUrl}/${itemId}`, {
                headers: { Authorization: token }
            });
            
            // Optimistic update - remove from local state
            setData(prevData => prevData.filter(item => item[idField] !== itemId));
            
        } catch(err) {
            console.error('Error deleting data:', err);
            toast.error('Не удалось удалить запись');
            // Refresh data to ensure consistency
            /*
            const response = await axios.get(getApiUrl, {
                headers: { Authorization: `Bearer ${token}` }
            });
            setData(response.data);
            */
        } finally {
            setLoading(false);
        }
    };
    useEffect(() => {
        //when user change an item in data, save it id
        //if id was set then trigger this useEffect, update item with this id (after few seconds bounce)
        //then when server return updated item search in data by id and replace it (updated for user also)
        if (!changedId || changedId === 0) return

        const timerId = setTimeout(async () => {
            try {
                console.log(patchApiUrl)
                const changedItem = data.find(item => item.id === changedId)
                const token = getToken()
                console.log(token)
                await api.patch(`${patchApiUrl}`, changedItem, {
                    headers: {Authorization: token}
                })
                setChangedId(0)
                toast.success("Обновлено")
            } catch(err) {
                toast.error("Ошибка сохранения данных")
            }
        }, 1500)
        return () => {
            clearTimeout(timerId)
        }

    }, [data])

    if (loading && !data.length) {
        return <div>Загрузка…</div>;
    }
    if (!loading && (!data || data.length === 0)) 
        return <div>Не удалось загрузить данные</div>
    return (
        <div className="content-wrapper">
            <h3>{name}</h3>
            <table >
                <thead>
                    <tr>
                        {Object.keys(data[0]).map(key => (
                            <th>
                                <span>{key}</span>
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                        {
                        data.map((item, index) => (
                            <tr key={index}>
                                {Object.entries(item).map(([name, value]) => 
                                <td key={name}>
                                    <div className='flex gap-1'>

                                    
                                    {patchApiUrl ? 
                                        <input name={name} value={`${value ? value : ""}`} onChange={(e) => updateDataValue(e, item.id)} /> :
                                        <p>{String(value)}</p>}
                                    {paramsAddons && paramsAddons[name] 
                                        && <button onClick={() => paramsAddons[name]["fn"](value)}>{paramsAddons[name]["msg"]}</button> }
                                    </div>
                                </td>)}
                                {deleteApiUrl &&
                                    <td><button type="button" aria-label="Удалить запись" onClick={() => deleteData(item)}><Trash size={20} style={{color: "var(--error-color-600)"}} /></button></td>}
                            </tr>
                        )) 
                        }
                </tbody>
            </table>

            
            {/* Add new data form */}
            {postApiUrl &&
                <form onSubmit={addData}>
                    {apiParams.map((param) => (
                        <div key={String(param)} className="param">
                            <FieldInput 
                                inputPlaceholder={String(param)} 
                                name={String(param)} 
                                inputValue={String(newValue[param] || '')}
                                onChange={updateNewValue}
                            />
                        </div>
                    ))}
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Добавляем…' : 'Добавить'}
                    </Button>
                </form>
            }
            <Toaster />
        </div>
    );
};
