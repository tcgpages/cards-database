import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ザシアンex" },
	illustrator: "PLANETA Mochizuki",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "こうてつぶそう" },
			damage: 20,
			cost: ["Colorless"],
			effect: { ja: "自分の山札から「基本鋼エネルギー」を1枚選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "スラッシュダウン" },
			damage: 210,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンは「スラッシュダウン」が使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 801332,
				tcgplayer: 630243,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [888],
}

export default card
