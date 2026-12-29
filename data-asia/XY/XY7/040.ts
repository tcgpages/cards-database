import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "レジロック" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Fighting"],

	description: { ja: "体を 作っている 岩石と 同じ 物が 世界中の あらゆる 地層で 見つかっている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "いわおとし" },
			damage: 40,
			cost: ["Fighting", "Colorless"],
		},
		{
			name: { ja: "ふくつのがんせき" },
			damage: "60+",
			cost: ["Fighting", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンが「ポケモンEX」なら、60ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563552,
				tcgplayer: 603967,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563552,
				tcgplayer: 603967,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [377],
}

export default card
