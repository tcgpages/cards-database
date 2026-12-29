import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "フワライドFB" },
	illustrator: "Lee HyunJung",
	category: "Pokemon",
	hp: 80,
	types: ["Psychic"],
	stage: "Basic",
	level: 50,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ポンプアップ" },
			effect: { ja: "相手のサイドの枚数が3枚以下なら、このポケモンの最大HPは「40」大きくなる。" },
		},
	],

	attacks: [
		{
			name: { ja: "シャドーボール" },
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹に、40ダメージ。このワザのダメージは、相手のベンチポケモンの弱点・抵抗力の影響を受ける。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677601,
				tcgplayer: 607401,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677601 },
		},
	],
	rarity: "Holo Rare",
	dexId: [426],
	suffix: "SP",
}

export default card
