import { Card } from "../../../interfaces"
import Set from "../XY7"

const card: Card = {
	set: Set,
	name: { ja: "ゴビット" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "古代の 科学力に よって 粘土から つくられた ポケモン。 数千年 動き続ける。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "スマッシュパンチ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563546,
				tcgplayer: 603926,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563546,
				tcgplayer: 603926,
			},
		},
	],
	rarity: "Common",
	dexId: [622],
}

export default card
