<template>
  <div class="container mt-5">
    <div class="row">
      <b-form-input v-model="newTask" placeholder="Enter task" @keyup.enter="add"> </b-form-input>
      <button type="button" class="btn btn-primary" @click="add">Primary</button>
    </div>

    <div class="row">
      <div class="col-md-3">
        <div class="p-2 alert alert-secondary">
          <h3>Backlog</h3>
          <draggable class="list-group" :list="arrBackLog" group="tasks">
            <transition-group>
            <div class="list-group-item" v-for="element in arrBackLog" :key="element.name">
              {{element.name}}
            </div>
            </transition-group>
          </draggable>
        </div>
      </div>

       <div class="col-md-3">
        <div class="p-2 alert alert-primary">
          <h3>Backlog</h3>
          <draggable class="list-group" :list="arrInProgres" group="tasks">
            <div class="list-group-item" v-for="element in arrInProgres" :key="element.name">
              {{element.name}}
            </div>
          </draggable>
        </div>
      </div>

       <div class="col-md-3">
        <div class="p-2 alert alert-warning">
          <h3>Backlog</h3>
          <draggable class="list-group" :list="arrTested" group="tasks">
            <div class="list-group-item" v-for="element in arrTested" :key="element.name">
              {{element.name}}
            </div>
          </draggable>
        </div>
      </div>

      <div class="col-md-3">
        <div class="p-2 alert alert-success">
          <h3>Backlog</h3>
          <draggable class="list-group" :list="arrDone" group="tasks">
            <div class="list-group-item" v-for="element in arrDone" :key="element.name">
              {{element.name}}
            </div>
          </draggable>
        </div>
      </div>
      
    </div>

    

    </div>
</template>

<script>
import draggable from 'vuedraggable'

  export default {
    components: {
      draggable
    },
    data() {
      return {
        newTask: "",
        arrBackLog: [
              {name: "task 1"},
              {name: "task 2"},
              {name: "task 3"},
          ],
        arrInProgres: [],
        arrTested: [],
        arrDone: [],
      }
    },
    computed: {
    },
    methods:{
      add(){
        if(this.newTask){
          this.arrBackLog.push({name: this.newTask})
          this.newTask = "";
        }
      }
      
    }
  }
</script>


<style lang="scss">
</style>