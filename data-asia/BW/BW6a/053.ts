import { Card } from "../../../interfaces"
import Set from "../BW6a"

const card: Card = {
	set: Set,
	name: { ja: "タブンネ" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "耳の 触角で 相手の 体調や タマゴから ポケモンが いつ でてくるのかも わかるのだ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "せわやき" },
			effect: {
				ja: "この特性は、このカードが手札にあるなら、自分の番に1回使える。自分のバトルポケモンのHPを「10」回復し、特殊状態も1つ回復する。その後、このカードをトラッシュする。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ヒップアタック" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568751,
				tcgplayer: 601593,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568751,
				tcgplayer: 601593,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [531],
}

export default card
