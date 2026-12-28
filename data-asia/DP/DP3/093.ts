import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ベロベルト" },
	illustrator: "Kazuyuki Kano",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "ぐんぐん のびる ベロを なんにでも まきつける。うかつに ちかよると だえきで べとべとに されてしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ベロリンガ" },
	level: 46,

	attacks: [
		{
			name: { ja: "したでまきとる" },
			cost: ["Colorless", "Colorless"],
			effect: {
				ja: "相手のポケモンを1匹選ぶ。ベンチポケモンを選んだなら、そのポケモンを相手のバトルポケモンと入れ替える。選んだポケモンに20ダメージを与え、コインを1回投げオモテならマヒにする。",
			},
		},
		{
			name: { ja: "そこぢから" },
			damage: 80,
			cost: ["Colorless", "Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、自分はワザを使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+30" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698876,
				tcgplayer: 605930,
			},
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 698876,
				tcgplayer: 605930,
			},
		},
	],
	rarity: "Holo Rare",
	dexId: [463],
}

export default card
