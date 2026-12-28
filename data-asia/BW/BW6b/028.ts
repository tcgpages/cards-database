import { Card } from "../../../interfaces"
import Set from "../BW6b"

const card: Card = {
	set: Set,
	name: { ja: "ドクロッグ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ドクロッグが 戦いの 前に のどを 鳴らすのは 毒袋に ためこんだ 毒を 練りこむためだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "グレッグル" },

	attacks: [
		{
			name: { ja: "リベンジ" },
			damage: "20+",
			cost: ["Colorless"],
			effect: { ja: "前の相手の番に、ワザのダメージで、自分のポケモンがきぜつしていたなら、70ダメージを追加。" },
		},
		{
			name: { ja: "どくづき" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンをどくにする。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 568475,
				tcgplayer: 601675,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 568475,
				tcgplayer: 601675,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [454],
}

export default card
