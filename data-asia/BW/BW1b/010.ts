import { Card } from "../../../interfaces"
import Set from "../BW1b"

const card: Card = {
	set: Set,
	name: { ja: "ヒヒダルマ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "戦いで 弱ると 岩のように 動かなくなる。 心を 研ぎ澄まし 精神力で 戦うのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ダルマッカ" },

	attacks: [
		{
			name: { ja: "ほのおのキバ" },
			damage: 20,
			cost: ["Fire", "Colorless"],
			effect: { ja: "相手のバトルポケモンをやけどにする。" },
		},
		{
			name: { ja: "あばれる" },
			damage: "70+",
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。ウラなら、このポケモンにも20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569925,
				tcgplayer: 600849,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569925,
				tcgplayer: 600849,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [555],
}

export default card
