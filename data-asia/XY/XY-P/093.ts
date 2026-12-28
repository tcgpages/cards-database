import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "メガディアンシーEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 190,
	types: ["Fairy"],
	stage: "MEGA",
	evolveFrom: { ja: "ディアンシーEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ダイヤモンドフォース" },
			damage: 100,
			cost: ["Fairy", "Fairy", "Colorless"],
			effect: { ja: "次の相手の番、自分のポケモン全員は、相手の「ポケモンEX」からワザのダメージを受けない。このポケモンがバトル場をはなれたら、この効果はなくなる。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [{ type: "Darkness", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 601998,
				cardmarket: 553184,
			},
		},
	],
	rarity: "Promo",
	dexId: [719],
}

export default card
