import { Card } from "../../../interfaces"
import Set from "../HSZ"

const card: Card = {
	set: Set,
	name: { ja: "トゲピー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 40,
	types: ["Colorless"],

	description: { ja: "みんなの 感じた 優しさや うれしさを 幸せに 変えている。 殻の中は 幸せ ばかりだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "メロメロアタック" },
			damage: 10,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568917 },
		},
	],
	rarity: "None",
	dexId: [175],
}

export default card
