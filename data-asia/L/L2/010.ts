import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "マグマッグ" },
	illustrator: "Yuka Morii",
	category: "Pokemon",
	hp: 60,
	types: ["Fire"],

	description: { ja: "かざんちたいに おおく はっせい。 あたたかい ところを さがして のろのろ はいずりまわっている。" },
	stage: "Basic",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "かっかざん" },
			effect: {
				ja: "自分の番に1回使える。自分の山札を上から1枚トラッシュ。トラッシュしたカードが炎エネルギーなら、このポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "かえん" },
			damage: 40,
			cost: ["Fire", "Fire", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 669007 },
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669007 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669007 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669007 },
		},
	],
	rarity: "Common",
	dexId: [218],
}

export default card
