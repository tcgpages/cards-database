import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "強力な サイコパワーの 影響で ゴチルゼルの 周囲の 空間が ねじれ 何万光年も 遠くの 星空が 映る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "マジックルーム" },
			effect: { ja: "このポケモンがバトル場にいるかぎり、相手は手札から「グッズ」を出して使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "マッドキネシス" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている超エネルギーの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 570018,
				tcgplayer: 600806,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 570018,
				tcgplayer: 600806,
			},
		},
	],
	rarity: "Rare",
	dexId: [576],
}

export default card
