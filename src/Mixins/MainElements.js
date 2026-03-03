
import axios from 'axios';
export const MainElements = {
    data(){
        return {
            
        }
    },
    computed: {
    },
    methods:{
        UpdateMain(main){
            axios.put('http://localhost:5000/api/SegMain/',main,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }})
                    .then(res=>{
                        console.log("Position change",res.data);
                        this.Edit = false;
                        this.ShowToast("Zmiany zostały zapisane" , "Sukces", 3000,"success" , true , false)
                    }, err =>{
                        console.log("Position Error",err);
                        this.Edit = false;
                    })
        },
        UpdateMainStatus(main){
            let mainTemp = {
                ID:main.ID,
                Status:main.Status,
            }
            console.log("main: ",main);
            axios.put('http://localhost:5000/api/SegMain/Status',mainTemp,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }})
                    .then(res=>{
                        console.log("Position change",res.data);
                        this.Edit = false;
                        this.ShowToast("Zmiany zostały zapisane" , "Sukces", 3000,"success" , true , false)
                    }, err =>{
                        console.log("Position Error",err);
                        this.Edit = false;
                    })
        },
        UdataAllMain(MainsTable){
             axios.put('http://localhost:5000/api/SegMain/all',MainsTable,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }})
                    .then(res=>{
                        console.log("Position change",res.data);
                        // this.GetScenerio();
                    }, err =>{
                        console.log("Position Error",err);
                    })
        },
        GetMainByID(mainID){
            axios.get('http://localhost:5000/api/SegMain/ByMainId/'+mainID,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            })
                .then(res=>{
                    if(res.status === 200){
                        console.log("Main updated",res.data.main)
                        this.Scenerio.SegMains.forEach((el, index) => {
                            if (el.ID === res.data.main.ID) this.Scenerio.SegMains.splice(index, 1, res.data.main);
                        })
                        this.imgRdn();
                    }
                }, err =>{
                    console.log("Main update ERROR",err)
                    this.$store.commit('UseAlert', ['danger ','Nie udało Wprowadzić niektórych zmian', 5])
                })
        },
        GetMainAdm(){
            axios.get('http://localhost:5000/api/SegMain/all/',{
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            })
                .then(res=>{
                    console.log("MainAdm all: ",res);
                    this.Mains = res.data;
                }, err =>{
                    console.log("Main update ERROR",err)
                    this.$store.commit('UseAlert', ['danger ','Nie udało Wprowadzić niektórych zmian', 5])
                })
        },
        GetScenerio(){

            axios.get('http://localhost:5000/api/SegMain/ByScenId/'+this.ActiveScenerioID,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }
            })
                .then(res=>{
                    if(res.status === 200){
                        console.log("getOne",res.data)
                        console.log("only mains",res.data.scenerio.SegMains)
                        this.Scenerio = res.data.scenerio;
                    }
                }, err =>{
                    console.log("getOne",err)
                    this.$store.commit('UseAlert', ['danger ','Nie udało się załadować scenariusza , błąd servera', 5])
                })
        },
        AddMain(scenerio){
            let segMain = {
                SegScenerioID: scenerio.ID,
                Color: '#36bdf7'
            };

             axios.post('http://localhost:5000/api/SegMain/',segMain,{
                headers: {
                    Authorization: localStorage.getItem('token')
                }
                })
                .then(res=>{
                    console.log("AddMain",res.data);
                    scenerio.SegMains.push(res.data.main);
                    this.ShowToast("Element dodany" , "Sukces", 4000,"success" , true , false)
                }, err =>{
                    console.log("AddMain",err);
                })
        },
        DeleteMain(main,mainIndex){

            this.ShowModal("Czy na pewno chcesz usunąć ten element","Potwierdź działanie","Tak","Nie","danger").then(value => { 
                if(value){
                    let segMain = {
                        ID: main.ID,
                        SegScenerioID: main.SegScenerioID 
                    };

                    axios.delete('http://localhost:5000/api/SegMain/',{
                        headers:{'Authorization': localStorage.getItem('token')} ,
                        data:  segMain  })
                            .then(res=>{
                                console.log("Delete",res.data);
                                this.Scenerio.SegMains.splice(mainIndex, 1);
                                this.ShowToast("Element usunięty" , "Sukces", 4000,"info" , true , false)
                            }, err =>{
                                console.log("Delete",err);
                                this.ShowToast("Wystapił błąd poczas jednej z operacji" , "Błąd", 4000,"danger" , true , false)
                            })
                }
            })
        },
        DeleteMainAdm(main,row){
            this.ShowModal("Czy na pewno chcesz usunąć ten element","Potwierdź działanie","Tak","Nie","danger").then(value => { 
                if(value){
                    let segMain = {
                        ID: main.ID,
                        SegScenerioID: main.SegScenerioID 
                    };

                    axios.delete('http://localhost:5000/api/SegMain/',{
                        headers:{'Authorization': localStorage.getItem('token')} ,
                        data:  segMain  })
                            .then(res=>{
                                console.log("Delete",res.data);
                                this.Mains.splice(row.index, 1);
                                this.ShowToast("Element usunięty" , "Sukces", 4000,"info" , true , false)
                            }, err =>{
                                console.log("Delete",err);
                                this.ShowToast("Wystapił błąd poczas jednej z operacji" , "Błąd", 4000,"danger" , true , false)
                            })
                }
            })
        }
    }
}

