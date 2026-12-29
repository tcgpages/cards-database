import { Card } from "../../../interfaces"
import Set from "../BW4"

const card: Card = {
	set: Set,
	name: { ja: "バシャーモ" },
	illustrator: "TOKIYA",
	category: "Pokemon",
	hp: 140,
	types: ["Fire"],

	description: { ja: "手首から 吹き出した 炎で こぶしを 包み込んだ パンチは 相手を 黒コゲに してしまう。" },
	stage: "Stage2",
	evolveFrom: { ja: "ワカシャモ" },

	attacks: [
		{
			name: { ja: "ブレイズキック" },
			damage: "40+",
			cost: ["Fire", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。ウラなら、相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "かえんほうしゃ" },
			damage: 130,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを1個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569245,
				tcgplayer: 601362,
			},
		},
	],
	rarity: "Rare",
	dexId: [257],
}

export default card
