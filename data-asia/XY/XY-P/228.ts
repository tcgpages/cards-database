import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ルギア" },
	illustrator: "Hajime Kusajima",
	category: "Pokemon",
	hp: 120,
	types: ["Colorless"],

	description: { ja: "海の神様と 伝えられる ポケモン。 嵐の 夜 姿を 見たという 話が 伝えられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "かぜおこし" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "エアロブラスト" },
			damage: "80+",
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602132,
				cardmarket: 553853,
			},
		},
	],
	rarity: "Promo",
	dexId: [249],
}

export default card
