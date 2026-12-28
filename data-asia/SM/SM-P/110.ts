import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマル" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "背中の ハリの 毛は 普段は 寝ている。 興奮すると 逆立ち 襲ってくる 敵を 突き刺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ほっぺすりすり" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ころがる" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598187,
				cardmarket: 468939,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [777],
}

export default card
