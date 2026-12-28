import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サーナイト" },
	illustrator: "Yuu Nishida",
	category: "Pokemon",
	hp: 130,
	types: ["Fairy"],

	description: { ja: "トレーナーを 守るためなら サイコパワーを 使いきり 小さな ブラックホールを 作り出す。" },
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },

	attacks: [
		{
			name: { ja: "まばゆいひかり" },
			damage: 130,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "このポケモンのHPを「30」回復し、特殊状態もすべて回復する。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 647563,
				cardmarket: 471674,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [282],
}

export default card
