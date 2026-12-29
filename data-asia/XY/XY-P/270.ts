import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "エルレイド" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Fighting"],

	description: { ja: "伸び縮みする ヒジの 刀で 戦う。 居合の 名手。 礼儀正しい ポケモン。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "さきよみ" },
			effect: { ja: "自分の山札を上から5枚見て、好きな順番に入れ替えて、山札の上にもどす。この特性は、自分の番に1回使える。" },
		},
	],

	attacks: [
		{
			name: { ja: "センシングブレード" },
			damage: "60+",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "この番、手札からサポートを出して使っていたなら、70ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602174,
				cardmarket: 554063,
			},
		},
	],
	rarity: "Promo",
	dexId: [475],
}

export default card
