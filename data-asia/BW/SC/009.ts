import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "キルリア" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "トレーナーが 喜ぶと キルリアに エネルギーが 満ちあふれ 楽しそうに くるくると 踊る。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラルトス" },

	attacks: [
		{
			name: { ja: "プリマステップ" },
			cost: ["Psychic"],
			effect: { ja: "このポケモンについている超エネルギーの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "おうふくビンタ" },
			damage: "20×",
			cost: ["Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 567607,
				tcgplayer: 602857,
			},
		},
	],
	rarity: "Common",
	dexId: [281],
}

export default card
