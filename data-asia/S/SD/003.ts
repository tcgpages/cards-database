import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Miki Tanaka",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "天敵に 見つからないように 葉っぱの 裏や 枝の すきまに 隠れて 進化の ときを 待つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 30,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481709,
				tcgplayer: 594910,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [14],
}

export default card
