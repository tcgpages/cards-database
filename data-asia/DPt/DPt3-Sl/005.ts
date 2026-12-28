import { Card } from "../../../interfaces"
import Set from "../DPt3-Sl"

const card: Card = {
	set: Set,
	name: { ja: "ライボルトG" },
	illustrator: "Ryota Saito",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],
	stage: "Basic",
	level: 58,

	attacks: [
		{
			name: { ja: "エネルギーきゅうしゅう" },
			cost: [],
			effect: { ja: "自分のトラッシュのエネルギーを2枚まで選び、自分につける。" },
		},
		{
			name: { ja: "かみなりのキバ" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 676457 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676457,
				tcgplayer: 608735,
			},
		},
	],
	rarity: "None",
	dexId: [310],
	suffix: "SP",
}

export default card
