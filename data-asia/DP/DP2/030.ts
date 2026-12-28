import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ギャラドス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "ひとたび すがたを あらわすと のやまの すべてを やきつくすまで いかりが しずまらない。" },
	stage: "Stage1",
	evolveFrom: { ja: "コイキング" },
	level: 49,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ドラゴンDNA" },
			effect: {
				ja: "このポケモンは、進化前に持っていたワザを使える（ワザエネルギーが、このポケモンについていないなら、使えない）。進化前のワザを使ったなら、そのワザのバトルポケモンに与えるダメージは、すべて「+30」される。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "あばれちらす" },
			damage: 80,
			cost: ["Water", "Water", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ続け、その間に出たオモテの数ぶんのカードを、相手の手札からオモテを見ないでトラッシュ。1回目のコインがウラなら、自分をこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+30" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699024 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 699024 },
		},
	],
	rarity: "Rare",
	dexId: [130],
}

export default card
