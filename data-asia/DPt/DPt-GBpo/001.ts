import { Card } from "../../../interfaces"
import Set from "../DPt-GBpo"

const card: Card = {
	set: Set,
	name: { ja: "ロゼリア" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "げんきな ロゼリアほど はなから いい かおりを かもしだし かいだ ひとを とても リラックスさせる。" },
	stage: "Basic",
	level: 17,

	attacks: [
		{
			name: { ja: "つるでうつ" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "どくえき" },
			damage: 10,
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手をどくにする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678429,
				tcgplayer: 608986,
			},
		},
	],
	rarity: "None",
	dexId: [315],
}

export default card
