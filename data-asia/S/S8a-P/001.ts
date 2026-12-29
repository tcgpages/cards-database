import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "リザードン" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "地上１４００メートルまで羽をつかって飛ぶことができる。高熱の炎をはく。" },
	stage: "Stage2",
	evolveFrom: { ja: "リザード" },
	level: "76",

	attacks: [
		{
			name: { ja: "ほのおのうず" },
			damage: 100,
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "自分のエネルギーカードを2枚はがしてすてる。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594633 },
		},
	],
	rarity: "Classic Collection",
	dexId: [6],

	abilities: [
		{
			type: "Pokemon Power",
			name: { ja: "エナジーバーン" },
			effect: { ja: "リザードンは、「炎」以外の自分のエネルギーを「炎」エネルギーとして扱うことができる。「こんらん」状態のときには使えない。" },
		},
	],
}

export default card
