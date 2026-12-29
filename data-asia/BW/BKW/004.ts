import { Card } from "../../../interfaces"
import Set from "../BKW"

const card: Card = {
	set: Set,
	name: { ja: "サメハダー" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "鉄板も かみちぎる キバを 持ち 泳ぐ 速度は 時速１２０キロ。 別名は 海のギャング。" },
	stage: "Stage1",
	evolveFrom: { ja: "キバニア" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "さめはだ" },
			effect: { ja: "このポケモンが、バトル場で相手のポケモンからワザのダメージを受けたとき、ワザを使ったポケモンにダメカンを2個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ハードバイト" },
			damage: "40+",
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604973,
				cardmarket: 567996,
			},
		},
	],
	rarity: "None",
	dexId: [319],
}

export default card
