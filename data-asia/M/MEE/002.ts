import { Card } from "../../../interfaces"
import Set from "../MEE"

const card: Card = {
	set: Set,
	name: { ja: "ロトム" },
	illustrator: "Yukiko Baba",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "プラズマで できた 体を 持つ。 電化製品に 潜りこみ 悪さを することで 知られている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんきショック" },
			damage: 50,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 709116 },
		},
	],
	regulationMark: "J",
	rarity: "None",
	dexId: [479],
}

export default card
