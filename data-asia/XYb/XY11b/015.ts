import { Card } from "../../../interfaces"
import Set from "../XY11b"

const card: Card = {
	set: Set,
	name: { ja: "カチコール" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 70,
	types: ["Water"],

	description: { ja: "マイナス１００度の 冷気で 敵を 氷漬けにする。 万年雪に 覆われた 山で 群れを 作る。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こおりをはる" },
			cost: ["Water"],
			effect: { ja: "このポケモンのHPを「30」回復する。" },
		},
		{
			name: { ja: "スノーアイス" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 562574,
				tcgplayer: 603269,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 562574 },
		},
	],
	rarity: "Common",
	dexId: [712],
}

export default card
