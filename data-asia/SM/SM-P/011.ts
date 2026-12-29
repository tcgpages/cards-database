import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "トゲデマル" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Lightning"],

	description: { ja: "背中の ハリの 毛は 普段は 寝ている。 興奮すると 逆立ち 襲ってくる 敵を 突き刺すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ころがる" },
			damage: 20,
			cost: ["Lightning"],
		},
		{
			name: { ja: "エレキスマッシュ" },
			damage: "40+",
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598088,
				cardmarket: 468409,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [777],
}

export default card
