import { Card } from "../../../interfaces"
import Set from "../ADV2"

const card: Card = {
	set: Set,
	name: { ja: "サーナイトex" },
	illustrator: "Hikaru Koike",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],
	stage: "Stage2",
	evolveFrom: { ja: "キルリア" },
	suffix: "ex",

	attacks: [
		{
			name: { ja: "ブレイクダウン" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札の枚数ぶんのダメージカウンターを、相手にのせる。" },
		},
		{
			name: { ja: "サイコストーム" },
			damage: "10×",
			cost: ["Psychic", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "おたがいの場のエネルギーの合計×10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }, { type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 784402,
				tcgplayer: 613547,
			},
		},
		{
			type: "holo",
			subtype: "unlimited",
			thirdParty: {
				cardmarket: 784402,
				tcgplayer: 613547,
			},
		},
	],
	rarity: "Ultra Rare",
	dexId: [282],
}

export default card
