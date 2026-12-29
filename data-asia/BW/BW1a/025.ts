import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ココロモリ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "いろいろな 周波数の 音波を 鼻の 穴から 発射する。 岩を 破壊する 音波も 出す。" },
	stage: "Stage1",
	evolveFrom: { ja: "コロモリ" },

	attacks: [
		{
			name: { ja: "メロメロ" },
			cost: ["Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手のバトルポケモンがワザを使うとき、相手はコインを1回投げる。ウラならそのワザは失敗。" },
		},
		{
			name: { ja: "ハートスタンプ" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570015,
				tcgplayer: 600835,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 570015,
				tcgplayer: 600835,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [528],
}

export default card
