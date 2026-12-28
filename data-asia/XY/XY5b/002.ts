import { Card } from "../../../interfaces"
import Set from "../XY5b"

const card: Card = {
	set: Set,
	name: { ja: "コクーン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "天敵に 見つからないように 葉っぱの 裏や 枝の すきまに 隠れて 進化の ときを 待つ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ビードル" },

	attacks: [
		{
			name: { ja: "むしくい" },
			damage: 20,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563756,
				tcgplayer: 603758,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563756,
				tcgplayer: 603758,
			},
		},
	],
	rarity: "Common",
	dexId: [14],
}

export default card
