import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "アーマーガア" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 170,
	types: ["Metal"],

	description: { ja: "ガラル地方の 空では 敵なし。 黒光りする 鋼の 姿は 相手を 威圧し 恐れさせる。" },
	stage: "Stage2",
	evolveFrom: { ja: "アオガラス" },

	attacks: [
		{
			name: { ja: "つつく" },
			damage: 50,
			cost: ["Colorless"],
		},
		{
			name: { ja: "くろがねのつばさ" },
			damage: 130,
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "のぞむなら、このポケモンについているエネルギーを2個選び、トラッシュする。その場合、次の相手の番、このポケモンが受けるワザのダメージは「-100」される。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482044,
				tcgplayer: 594977,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [823],
}

export default card
