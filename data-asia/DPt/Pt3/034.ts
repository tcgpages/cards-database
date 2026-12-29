import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "ミロカロス" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],
	stage: "Stage1",
	evolveFrom: { ja: "ヒンバス" },
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "アクアミラージュ" },
			effect: { ja: "自分の手札が1枚もないなら、このポケモンは、相手のポケモンのワザによるダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ひきしお" },
			damage: "80-",
			cost: ["Water", "Water", "Colorless"],
			effect: { ja: "このワザのダメージは、自分のダメージカウンター×10ダメージぶん、小さくなる。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 677573 },
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677573 },
		},
	],
	rarity: "Uncommon",
	dexId: [350],
}

export default card
