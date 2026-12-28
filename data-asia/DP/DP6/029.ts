import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "マルマイン" },
	illustrator: "Kent Kanetsuna",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],
	stage: "Stage1",
	evolveFrom: { ja: "ビリリダマ" },
	level: 46,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "ツルピカ" },
			effect: {
				ja: "このポケモンが、バトル場で相手のワザのダメージを受けたとき（このポケモンのHPがなくなっても）、相手のポケモン全員に、ダメージカウンターを、それぞれ1個ずつのせる。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "じゃくでんりゅう" },
			damage: 30,
			cost: ["Lightning"],
			effect: { ja: "前の相手の番に、自分がワザのダメージを受けていたなら、相手をマヒにする。" },
		},
		{
			name: { ja: "スピードスター" },
			damage: 60,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690588,
				tcgplayer: 608147,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 690588,
				tcgplayer: 608147,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [101],
}

export default card
