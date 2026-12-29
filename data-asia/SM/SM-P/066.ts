import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ルナアーラ" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Psychic"],

	description: { ja: "コスモッグが 進化した ♀だと いわれる。 第３の 眼が 浮かぶとき 別世界へと 飛び去っていく。" },
	stage: "Stage2",
	evolveFrom: { ja: "コスモウム" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ファントムガード" },
			effect: { ja: "このポケモンに超エネルギーがついているなら、このポケモンが受けるワザのダメージは「-20」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "フルムーンレイ" },
			damage: "80+",
			cost: ["Psychic", "Psychic", "Psychic"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598143,
				cardmarket: 468699,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [792],
}

export default card
