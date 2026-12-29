import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ケムッソ" },
	illustrator: "Naoyo Kimura",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "森や 草むらに 生息。 敵に 襲われた ときは お尻の 毒の トゲで 対抗する。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "むれる" },
			cost: ["Grass"],
			effect: { ja: "自分の山札から「ケムッソ」を1枚選び、ベンチに出す。そして山札を切る。" },
		},
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 602033,
				cardmarket: 553359,
			},
		},
	],
	rarity: "Promo",
	dexId: [265],
}

export default card
