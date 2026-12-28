import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "Ken Sugimori",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],

	description: { ja: "てっぱんも かみちぎる キバを もち およぐ そくどは じそく120キロ。  べつめいは うみのギャング。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },
	level: 39,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "さめはだ" },
			effect: { ja: "このポケモンが、バトル場で相手のワザによるダメージを受けたとき（このポケモンのHPがなくなっても）、そのワザを使ったポケモンにダメージカウンターを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "きずをせめる" },
			damage: "60+",
			cost: ["Water", "Colorless", "Colorless"],
			effect: {
				ja: "ダメージを与えるとき、すでに相手にダメージカウンターが2個以上のっているなら、20ダメージを追加。このワザは、相手の弱点・抵抗力・すべての効果に関係なく、ダメージを与える。",
			},
		},
	],

	weaknesses: [{ type: "Lightning", value: "+20" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698891,
				tcgplayer: 605967,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698891,
				tcgplayer: 605967,
			},
		},
	],
	rarity: "Rare",
	dexId: [319],
}

export default card
