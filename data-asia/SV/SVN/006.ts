import { Card } from "../../../interfaces"
import Set from "../SVN"

const card: Card = {
	set: Set,
	name: { ja: "ピジョットex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 280,
	types: ["Colorless"],
	stage: "Stage2",
	evolveFrom: { ja: "ピジョン" },
	suffix: "EX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "マッハサーチ" },
			effect: {
				ja: "自分の番に1回使える。自分の山札から好きなカードを1枚選び、手札に加える。そして山札を切る。この番、すでに別の「マッハサーチ」を使っていたなら、この特性は使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ふきすさぶ" },
			damage: 120,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "のぞむなら、場に出ているスタジアムをトラッシュする。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 807548 },
		},
	],
	regulationMark: "G",
	rarity: "None",
	dexId: [18],
}

export default card
