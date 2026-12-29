import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ネイティオ" },
	illustrator: "so-taro",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "ほとんど 動かず 鳴きもせず じっとするのは 過去と 未来を 見ているからだと 信じられている。" },
	stage: "Stage1",
	evolveFrom: { ja: "ネイティ" },

	attacks: [
		{
			name: { ja: "エネワープ" },
			cost: ["Colorless"],
			effect: { ja: "相手のベンチポケモンについているエネルギーを1個選び、相手のバトルポケモンにつけ替える。" },
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "10+",
			cost: ["Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×30ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 481894,
				tcgplayer: 594947,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [178],
}

export default card
