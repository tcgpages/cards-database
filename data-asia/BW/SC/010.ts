import { Card } from "../../../interfaces"
import Set from "../SC"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "トレーナーを 守るためなら サイコパワーを 使いきり 小さな ブラックホールを 作り出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	attacks: [
		{
			name: { ja: "サイケこうせん" },
			damage: 40,
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手のバトルポケモンをこんらんにする。" },
		},
		{
			name: { ja: "エターナルブライト" },
			cost: ["Psychic", "Psychic"],
			effect: { ja: "このポケモンにのっているダメカンをすべて、相手のバトルポケモンにのせ替える。次の自分の番、このポケモンは「エターナルブライト」を使えない。" },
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
				cardmarket: 567608,
				tcgplayer: 602858,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [282],
}

export default card
