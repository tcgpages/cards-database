import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "バクフーン" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 110,
	types: ["Fire"],

	description: { ja: "ほのおの ばくふうで こうげき。 しゃくねつの ほのおで かげろうを つくりだし すがたを かくす。" },
	stage: "Stage2",
	evolveFrom: { ja: "マグマラシ" },
	level: 46,

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "たきつける" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュの炎エネルギーを1枚、自分のベンチポケモンにつける。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "きかねつ" },
			damage: 60,
			cost: ["Fire", "Fire", "Colorless"],
			effect: { ja: "相手の水エネルギーを1個トラッシュ。" },
		},
	],

	weaknesses: [{ type: "Water", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699019 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699019,
				tcgplayer: 605804,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [157],
}

export default card
