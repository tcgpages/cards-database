import { Card } from "../../../interfaces"
import Set from "../L1b"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "しっぽを たてて まわりの ようすを さぐっていると ときどき かみなりが しっぽに おちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しっぽでたたく" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "でんこうせっか" },
			damage: "20+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 670025,
				tcgplayer: 608267,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 670025 },
		},
	],
	rarity: "Common",
	dexId: [25],
}

export default card
