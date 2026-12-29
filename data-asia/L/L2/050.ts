import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "クチート" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 60,
	types: ["Metal"],

	description: { ja: "はがねの ツノが へんけいして できた おおきな アゴで あいてに がぶりと かみつくのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "わがままドロー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札を上から1枚見る。その後、そのカードを手札に加える。または、そのカードをトラッシュし、山札からカードを1枚引く。" },
		},
		{
			name: { ja: "はかいのアゴ" },
			damage: 30,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにして、そのポケモンについているエネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669052,
				tcgplayer: 608844,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669052 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669052 },
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669052 },
		},
	],
	rarity: "Common",
	dexId: [303],
}

export default card
