import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "カメックス" },
	illustrator: "Daisuke Ito",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "こうらの ロケットほうから ふきだす すいりゅうは ぶあつい てっぱんも いっぱつで つらぬく はかいりょく。" },
	stage: "Stage2",
	evolveFrom: { ja: "カメール" },
	level: 52,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "みずびたし" },
			effect: {
				ja: "自分の番に1回使え、使ったら、自分の番は終わる。自分の手札の水の基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ハイドロポンプ" },
			damage: "50+",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "ワザエネルギーよりも多く水エネルギーがついているなら、多い水エネルギー×20ダメージを追加。追加できるのは水エネルギー2個ぶんまで。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698797,
				tcgplayer: 605889,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698797,
				tcgplayer: 605889,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [9],
}

export default card
