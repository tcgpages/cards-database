import { Card } from "../../../interfaces"
import Set from "../XY8b"

const card: Card = {
	set: Set,
	name: { ja: "ウリムー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "いい においを かぎつけると あとさき 考えずに においの 方向へ ダッシュしてしまう。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "こなゆき" },
			cost: ["Colorless"],
			effect: { ja: "相手のバトルポケモンをねむりにする。" },
		},
		{
			name: { ja: "どろかけ" },
			damage: 40,
			cost: ["Fighting", "Fighting", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563420,
				tcgplayer: 604123,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563420 },
		},
	],
	rarity: "Common",
	dexId: [220],
}

export default card
