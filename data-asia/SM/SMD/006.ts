import { Card } from "../../../interfaces"
import Set from "../SMD"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマル" },
	illustrator: "Yasuda Shuhei",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "背中の ハリの 毛は 普段は 寝ている。 興奮すると 逆立ち 襲ってくる 敵を 突き刺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "びりびりちくちく" },
			damage: 30,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 561347,
				tcgplayer: 598635,
			},
		},
	],
	regulationMark: "A",
	rarity: "None",
	dexId: [777],
}

export default card
