import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ダーテング" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 140,
	types: ["Grass"],

	description: { ja: "森の 神様と 恐れられていた ポケモン。 相手の 考えを 読み 先回りする 能力を 持つ。" },
	stage: "Stage2",
	evolveFrom: { ja: "コノハナ" },

	attacks: [
		{
			name: { ja: "かぜさらい" },
			damage: "30+",
			cost: ["Grass"],
			effect: { ja: "相手の手札を見て、その中のポケモンを1枚選び、相手の山札の下にもどす。もどした場合、30ダメージを追加。" },
		},
		{
			name: { ja: "てんぐのまい" },
			damage: "60+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 601944,
				cardmarket: 552894,
			},
		},
	],
	rarity: "Promo",
	dexId: [275],
}

export default card
