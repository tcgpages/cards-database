import { Card } from "../../../interfaces"
import Set from "../M-P"

const card: Card = {
	set: Set,
	name: { ja: "メガタブンネex" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 270,
	types: ["Colorless"],
	stage: "Basic",
	suffix: "EX",

	attacks: [
		{
			name: { ja: "カレイドワルツ" },
			cost: ["Colorless"],
			effect: { ja: "コインを3回投げ、オモテの数×2枚ぶんまで、自分の山札から基本エネルギーを選び、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
		{
			name: { ja: "イヤーフォース" },
			damage: "20+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×80ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 734561 },
		},
	],
	regulationMark: "J",
	rarity: "Promo",
	dexId: [531],
}

export default card
