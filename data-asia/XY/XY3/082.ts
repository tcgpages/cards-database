import { Card } from "../../../interfaces"
import Set from "../XY3"

const card: Card = {
	set: Set,
	name: { ja: "オンバット" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "真っ暗な 洞窟で 暮らす。 ２０万ヘルツの 超音波を 大きな 耳から 発射する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "かぜおこし" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564137,
				tcgplayer: 603508,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 564137 },
		},
	],
	rarity: "Common",
	dexId: [714],
}

export default card
