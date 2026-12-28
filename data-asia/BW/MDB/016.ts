import { Card } from "../../../interfaces"
import Set from "../MDB"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "MAHOU",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],

	description: { ja: "トレーナーが 喜ぶと キルリアに エネルギーが 満ちあふれ 楽しそうに くるくると 踊る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
		{
			name: { ja: "サイコキネシス" },
			damage: "40+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のバトルポケモンについているエネルギーの数×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604801,
				cardmarket: 568212,
			},
		},
	],
	rarity: "None",
	dexId: [281],
}

export default card
