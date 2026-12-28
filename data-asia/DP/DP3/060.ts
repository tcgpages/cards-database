import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ルージュラ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "なきごえは まるで にんげんの ことばのように きこえるが いみは まったく りかいできない。" },
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "こおりのキッス" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "前の相手の番に、自分がワザによるダメージを受けていたなら、相手をマヒにする。" },
		},
		{
			name: { ja: "あくまのキッス" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "自分のダメージカウンターを2個選び、相手にのせ替える。自分の進化前に「ムチュール」のカードがあるなら、選ぶダメージカウンターの数は4個になる。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698829,
				tcgplayer: 605927,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698829,
				tcgplayer: 605927,
			},
		},
	],
	rarity: "Common",
	dexId: [124],
}

export default card
