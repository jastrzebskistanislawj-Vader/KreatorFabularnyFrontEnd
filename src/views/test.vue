<template>
  <div class="row">
    <div class="col-1">
      <button class="btn btn-secondary button" @click="add">Add</button>
    </div>

    <div class="col-7">
      <h3>Draggable {{ draggingInfo }}</h3>

      <draggable tag="ul" :list="list" class="list-group" handle=".handle">
        <li
          class="list-group-item"
          v-for="(element, idx) in list"
          :key="element.name"
        >
          <i class="fa fa-align-justify handle">ASDASDA</i>

          <span class="text">{{ element.name }} </span>

          <input type="text" class="form-control" v-model="element.text" />

          <i class="fa fa-times close" @click="removeAt(idx)"></i>
        </li>
      </draggable>
    </div>

    <!-- <rawDisplayer class="col-3" :value="list" title="List" /> -->

  <div id="example-1">
    <button @click="show = !show">
      Toggle render
    </button>
    <transition name="slide-fade">
      <p v-if="show">hello</p>
    </transition>
  </div>
    <b-button class="mb-2" variant="primary" @click="ToastRun">
      Show toast
    </b-button>

    <b-button class="mb-2" variant="primary" @click="ToastRun2">
      Show toast2
    </b-button>
    



  <div>
  <b-card
    img-src="https://picsum.photos/600/300/?image=25"
    img-alt="Image"
    img-top
    tag="article"
    style="max-width: 20rem;"
    class="mb-2 ScenerioCard"
  >
    <b-card-title class="ScenerioTitle">
      witaj w komnatach
    </b-card-title>
    <b-card-text>
      Some quick example text to build on the card title and make up the bulk of the card's content.
    </b-card-text>

    <b-button href="#" variant="primary">Go somewhere</b-button>
  </b-card>



  
</div>

  </div>





  


</template>

<script>
let id = 3;
import draggable from "vuedraggable";
export default {
  name: "handle",
  display: "Handle",
  instruction: "Drag using the handle icon",
  order: 5,
  components: {
    draggable
  },
  data() {
    return {
      list: [
        { name: "John", text: "", id: 0 },
        { name: "Joao", text: "", id: 1 },
        { name: "Jean", text: "", id: 2 }
      ],
      dragging: false,
      show: true
    };
  },
  computed: {
    draggingInfo() {
      return this.dragging ? "under drag" : "";
    }
  },
  methods: {
    removeAt(idx) {
      this.list.splice(idx, 1);
    },
    add: function() {
      id++;
      this.list.push({ name: "Juan " + id, id, text: "" });
    },
    ToastRun(){
      console.log("jestem w test")
      this.$store.commit('UseToast', ['danger','Nie udało się załadować scenariusza', 'ok' , 1000])
    },
    ToastRun2(){
      console.log("jestem w test")
      this.$store.commit('UseToast', ['danger','Nie ', 'ok2' ,1000,true])
    }

  }
};
</script>
<style scoped>
.button {
  margin-top: 35px;
}
.handle {
  float: left;
  padding-top: 8px;
  padding-bottom: 8px;
}
.close {
  float: right;
  padding-top: 8px;
  padding-bottom: 8px;
}
input {
  display: inline-block;
  width: 50%;
}
.text {
  margin: 20px;
}



.slide-fade-enter-active {
  transition: all .25s ease;
}
/* .slide-fade-leave-active {
  transition: all .8s cubic-bezier(1.0, 0.5, 0.8, 1.0);
} */
.slide-fade-enter, .slide-fade-leave-to{
  transform: translateX(10px);
  opacity: 0;
}

.ScenerioCard{
  box-shadow: 8px 7px 14px -11px rgb(15, 15, 15);
}

.ScenerioTitle {
  width: 100%;
  max-height: 100px;
}

</style>




