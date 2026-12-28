import { Card } from "../../../interfaces"
import Set from "../S2a"

const card: Card = {
	set: Set,
	name: { ja: "ガラル バリコオル" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 120,
	types: ["Water"],

	description: { ja: "タップダンスの 達人。 氷で できた ステッキを 振り 軽やかな ステップを 披露する。" },
	stage: "Stage1",
	evolveFrom: { ja: "ガラル バリヤード" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "シャッフルダンス" },
			effect: { ja: "自分の番に1回使える。ウラになっている相手のサイドを1枚選び、相手の山札の一番上のカードと、ウラのまま入れ替える。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッドパーティ" },
			damage: "20×",
			cost: ["Water", "Colorless", "Colorless"],
			effect: { ja: "自分のトラッシュにある、ワザ「マッドパーティ」を持つポケモンの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 570292 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [866],
}

export default card
