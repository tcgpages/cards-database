import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "尻尾を 立てて まわりの 様子を 探っていると ときどき 雷が 尻尾に 落ちてくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいりょうはっせい!?" },
			cost: ["Lightning", "Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数ぶんまで、自分の山札から「ピカチュウ」を選び、ベンチに出す。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601974,
				cardmarket: 553064,
			},
		},
	],
	rarity: "Promo",
	dexId: [25],
}

export default card
