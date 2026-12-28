import { Card } from "../../../interfaces"
import Set from "../KLD"

const card: Card = {
	set: Set,
	name: { ja: "コダック" },
	illustrator: "match",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "不思議な 能力を 持てあまし いつも 頭痛に 悩まされている たまに 不思議な力を 使う。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "げんわくダンス" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをこんらんにする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604842,
				cardmarket: 568940,
			},
		},
	],
	rarity: "None",
	dexId: [54],
}

export default card
