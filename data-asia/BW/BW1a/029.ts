import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ダンゴロ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Fighting"],

	description: { ja: "６角形の 耳を 持つ。 地底で 圧縮された 体は 鉄に 負けないくらい 硬い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かたくなる" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このポケモンは「40」以下のワザのダメージを受けない。" },
		},
		{
			name: { ja: "ずつき" },
			damage: 40,
			cost: ["Fighting", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570019,
				tcgplayer: 600826,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570019,
				tcgplayer: 600826,
			},
		},
	],
	rarity: "Common",
	dexId: [524],
}

export default card
