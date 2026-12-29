import { Card } from "../../../interfaces"
import Set from "../XY1b"

const card: Card = {
	set: Set,
	name: { ja: "ブリガロン" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 160,
	types: ["Grass"],

	description: { ja: "体当たりで ５０トンの 戦車を ひっくり返す パワー。 自分が 盾となって 仲間を 守る。" },
	stage: "Stage2",
	evolveFrom: { ja: "ハリボーグ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ニードルガード" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "タッチダウン" },
			damage: 90,
			cost: ["Grass", "Grass", "Colorless", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 564436,
				tcgplayer: 603152,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 564436,
				tcgplayer: 603152,
			},
		},
	],
	rarity: "Rare",
	dexId: [652],
}

export default card
