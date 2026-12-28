import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ジラーチ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 70,
	types: ["Metal"],

	description: { ja: "１０００年に 一度 清らかな 歌声を 聞くことで ７日の あいだ だけ 目を 覚ます。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ゆめのおつげ" },
			effect: { ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。自分の山札を上から2枚見て、どちらか1枚を選び、手札に加える。残りのカードは、山札の上にもどす。" },
		},
	],

	attacks: [
		{
			name: { ja: "アメイジングスター" },
			cost: ["Psychic", "Fighting", "Metal"],
			effect: { ja: "自分の山札から基本エネルギーを7枚まで選び、自分のポケモンに好きなようにつける。そして山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 571943 },
		},
	],
	regulationMark: "D",
	rarity: "Amazing Rare",
	dexId: [385],
}

export default card
